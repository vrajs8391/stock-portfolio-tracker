const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const API = "/api/stocks";

const form = document.getElementById("stockForm");
const tableBody = document.getElementById("tableBody");
const search = document.getElementById("search");

document.getElementById("username").textContent = localStorage.getItem("username");

let portfolio = [];

// Global headers for requests with JSON payloads
const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
};

// Simple auth header for GET / DELETE requests
const authHeader = {
    "Authorization": `Bearer ${token}`
};

// ===================== LOAD DATA =====================

window.onload = () => {
    loadStocks();
};

// ===================== LOAD STOCKS =====================

async function loadStocks() {

    try {
        const response = await fetch(API, {
            headers: authHeader
        });

        portfolio = await response.json();
        displayStocks(portfolio);
        updateSummary(portfolio);

    } catch (err) {
        console.log(err);
    }

}

// ===================== DISPLAY TABLE =====================

function displayStocks(data) {

    tableBody.innerHTML = "";
    data.forEach(stock => {

        const profitClass =
            Number(stock.profitLoss) >= 0
                ? "profit"
                : "loss";

        const totalDividend = Number(stock.totalDividend || 0);

        tableBody.innerHTML += `

        <tr>
            <td>${stock.srNo}</td>
            <td>${stock.companyName}</td>
            <td>${stock.shares}</td>
            <td>₹${Number(stock.purchasePrice).toFixed(2)}</td>
            <td>₹${stock.totalInvestment}</td>
            <td>₹${Number(stock.currentPrice).toFixed(2)}</td>
            <td>₹${stock.marketValue}</td>
            <td class="${profitClass}">
                ₹${stock.profitLoss}
            </td>
            <td class="${profitClass}">
                ${stock.profitLossPercent}%
            </td>
            <td>
                <button
                    class="dividendBtn"
                    onclick="showDividend('${stock._id}')">
                    ₹${totalDividend.toFixed(2)}
                </button>
            </td>
            <td>
                <button
                    class="editBtn"
                    onclick="editStock('${stock._id}')">
                    Edit
                </button>
                <button
                    class="deleteBtn"
                    onclick="deleteStock('${stock._id}')">
                    Delete
                </button>
            </td>
        </tr>

        `;

    });
}

// ===================== SAVE / UPDATE =====================

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const id = document.getElementById("stockId").value;
    const stock = {
        companyName: document.getElementById("companyName").value,
        shares: Number(document.getElementById("shares").value),
        purchasePrice: Number(document.getElementById("purchasePrice").value),
        currentPrice: Number(document.getElementById("currentPrice").value)
    };

    try {
        if (id) {
            await fetch(API + "/" + id, {
                method: "PUT",
                headers: headers,
                body: JSON.stringify(stock)
            });
            showMessage("✅ Stock updated successfully.", "success");
        }
        else {
            await fetch(API, {
                method: "POST",
                headers: headers,
                body: JSON.stringify(stock)
            });
            showMessage("✅ Stock added successfully.", "success");
        }

        form.reset();
        document.getElementById("stockId").value = "";
        loadStocks();

    } catch (err) {
        console.log(err);
        showMessage("❌ Operation failed.", "error");
    }

});

// ===================== EDIT =====================

function editStock(id) {

    const stock = portfolio.find(item => item._id === id);

    if (!stock) return;

    document.getElementById("stockId").value = stock._id;
    document.getElementById("companyName").value = stock.companyName;
    document.getElementById("shares").value = stock.shares;
    document.getElementById("purchasePrice").value = stock.purchasePrice;
    document.getElementById("currentPrice").value = stock.currentPrice;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ===================== DELETE =====================

async function deleteStock(id) {

    const ok = confirm("Delete this stock?");

    if (!ok) return;

    try {
        await fetch(API + "/" + id, {
            method: "DELETE",
            headers: authHeader
        });
        showMessage("🗑️ Stock deleted successfully.", "success");
        loadStocks();

    } catch (err) {
        console.log(err);
        showMessage("❌ Failed to delete stock.", "error");
    }
}

async function showDividend(stockId) {
    document.getElementById("selectedStockId").value = stockId;
    document.getElementById("dividendModal").style.display = "block";
    document.getElementById("dividendDate").value =
        new Date().toISOString().split("T")[0];

    await loadDividendHistory(stockId);
}

function closeDividendModal() {
    document.getElementById("dividendModal").style.display = "none";
    document.getElementById("dividendBody").innerHTML = "";
    document.getElementById("dividendTotal").innerText = "₹0";
}

async function loadDividendHistory(stockId) {

    try {
        const response = await fetch(`${API}/${stockId}/dividend`, {
            headers: authHeader
        });

        const dividends = await response.json();
        const stock = portfolio.find(item => item._id === stockId);
        const body = document.getElementById("dividendBody");

        body.innerHTML = "";
        let totalDividend = 0;

        dividends.forEach(dividend => {
            totalDividend += dividend.totalAmount;
            const date = new Date(dividend.date).toLocaleDateString();

            body.innerHTML += `

            <tr>
                <td>${date}</td>
                <td>₹${Number(dividend.amountPerShare).toFixed(2)}</td>
                <td>${stock.shares}</td>
                <td>₹${Number(dividend.totalAmount).toFixed(2)}</td>
                <td>
                    <button
                        class="deleteBtn"
                        onclick="deleteDividend('${stockId}', '${dividend._id}')">
                        Delete
                    </button>
                </td>
            </tr>

            `;

        });

        document.getElementById("dividendTotal").innerText =
            "₹" + totalDividend.toLocaleString();
    }

    catch (err) {
        console.log(err);
        alert("Failed to load dividend history.");
    }

}

// ===================== SUMMARY =====================

function updateSummary(data) {

    let investment = 0;
    let market = 0;
    let overallProfit = 0;
    let totalProfit = 0;
    let totalLoss = 0;
    let totalDividend = 0;

    data.forEach(stock => {
        investment += Number(stock.totalInvestment);
        market += Number(stock.marketValue);

        const profitLoss = Number(stock.profitLoss);
        const dividend = Number(stock.totalDividend || 0);

        totalDividend += dividend;
        overallProfit += profitLoss;

        if (profitLoss >= 0) {
            totalProfit += profitLoss;
        } else {
            totalLoss += Math.abs(profitLoss);
        }
    });

    document.getElementById("totalInvestment").innerText = "₹" + investment.toLocaleString();
    document.getElementById("marketValue").innerText = "₹" + market.toLocaleString();
    document.getElementById("totalProfit").innerText = "₹" + totalProfit.toLocaleString();
    document.getElementById("totalLoss").innerText = "₹" + totalLoss.toLocaleString();
    document.getElementById("totalDividend").innerText = "₹" + totalDividend.toLocaleString();

    const overall = document.getElementById("overallPL");
    overall.innerText = "₹" + overallProfit.toLocaleString();
    overall.style.color = overallProfit >= 0 ? "green" : "red";
}

// ===================== SEARCH =====================

search.addEventListener("keyup", () => {
    const keyword = search.value.toLowerCase();
    const filtered = portfolio.filter(stock =>
        stock.companyName.toLowerCase().includes(keyword)
    );
    displayStocks(filtered);
});

function showMessage(message, type) {
    const msg = document.getElementById("message");
    msg.innerText = message;
    msg.className = "";
    msg.classList.add(type);

    setTimeout(() => {
        msg.className = "";
    }, 3000);
}

function exportToExcel() {

    let totalInvestment = 0;
    let totalMarketValue = 0;
    let totalProfit = 0;
    let totalLoss = 0;
    let overallProfit = 0;
    let totalDividend = 0;

    const excelData = [];

    excelData.push(["STOCK PORTFOLIO REPORT"]);
    excelData.push([]);

    excelData.push([
        "Sr. No.",
        "Company Name",
        "No. of Shares",
        "Purchase Price (₹)",
        "Current Price (₹)",
        "Total Investment (₹)",
        "Market Value (₹)",
        "Profit/Loss (₹)",
        "Profit/Loss (%)",
        "Dividend Received (₹)"
    ]);

    portfolio.forEach((stock, index) => {

        totalInvestment += Number(stock.totalInvestment);
        totalMarketValue += Number(stock.marketValue);

        const profitLoss = Number(stock.profitLoss);
        const dividend = Number(stock.totalDividend || 0);

        overallProfit += profitLoss;
        totalDividend += dividend;

        if (profitLoss >= 0) {
            totalProfit += profitLoss;
        } else {
            totalLoss += Math.abs(profitLoss);
        }

        excelData.push([
            index + 1,
            stock.companyName,
            stock.shares,
            Number(stock.purchasePrice),
            Number(stock.currentPrice),
            Number(stock.totalInvestment),
            Number(stock.marketValue),
            Number(stock.profitLoss),
            Number(stock.profitLossPercent),
            dividend
        ]);

    });

    excelData.push([]);
    excelData.push(["PORTFOLIO SUMMARY"]);
    excelData.push(["Total Investment", totalInvestment]);
    excelData.push(["Market Value", totalMarketValue]);
    excelData.push(["Total Profit", totalProfit]);
    excelData.push(["Total Loss", totalLoss]);
    excelData.push(["Total Dividend", totalDividend]);
    excelData.push(["Overall Profit/Loss", overallProfit]);

    const worksheet = XLSX.utils.aoa_to_sheet(excelData);

    worksheet["!cols"] = [
        { wch: 8 },   // Sr. No.
        { wch: 25 },  // Company Name
        { wch: 15 },  // Shares
        { wch: 18 },  // Purchase Price
        { wch: 18 },  // Current Price
        { wch: 20 },  // Total Investment
        { wch: 18 },  // Market Value
        { wch: 18 },  // Profit/Loss
        { wch: 18 },  // Profit/Loss %
        { wch: 20 }   // Dividend
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Portfolio");
    XLSX.writeFile(workbook, "Stock_Portfolio_Report.xlsx");

}

async function addDividend() {

    const stockId = document.getElementById("selectedStockId").value;
    const date = document.getElementById("dividendDate").value;
    const amountPerShare = Number(document.getElementById("amountPerShare").value);

    if (!date || amountPerShare <= 0) {
        alert("Please enter a valid date and dividend amount.");
        return;
    }

    try {
        const response = await fetch(`${API}/${stockId}/dividend`, {
            method: "POST",
            headers: headers,
            body: JSON.stringify({ date, amountPerShare })
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message);

        document.getElementById("amountPerShare").value = "";
        await loadStocks();
        await loadDividendHistory(stockId);
        showMessage("✅ Dividend added successfully.", "success");

    } catch (err) {
        console.log(err);
        showMessage("❌ Failed to add dividend.", "error");
    }

}

async function deleteDividend(stockId, dividendId) {
    const ok = confirm("Delete this dividend?");
    if (!ok) return;

    try {
        const response = await fetch(`${API}/${stockId}/dividend/${dividendId}`, {
            method: "DELETE",
            headers: authHeader
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message);

        await loadStocks();
        await loadDividendHistory(stockId);
        showMessage("🗑️ Dividend deleted successfully.", "success");

    } catch (err) {
        console.log(err);
        showMessage("❌ Failed to delete dividend.", "error");
    }
}

window.onclick = function (event) {
    const modal = document.getElementById("dividendModal");
    if (event.target === modal) {
        closeDividendModal();
    }
};

document.getElementById("exportBtn").addEventListener("click", exportToExcel);

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        window.location.href = "login.html";
    });
}