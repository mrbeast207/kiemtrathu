let products = JSON.parse(localStorage.getItem("products")) || []
renderProduct();
function addProduct() {
    let name = document.getElementById("iName").value.trim();
    let price = document.getElementById("iPrice").value;
    let stock = document.getElementById("iStock").value;
    if (name === "") {
        alert("Tên không được để trống");
        return;
    }
    if (price === "" || price < 0) {
        alert("Giá không hợp lệ");
        return;
    }
    if (stock === "" || stock < 0) {
        alert("Số lượng không hợp lệ");
        return;
    }
    let check = products.find(item => item.name === name);
    if (check) {
        alert("Sản phẩm đã tồn tại");
        return;
    }
    let id = "SP" + Math.floor(Math.random() * 1000000);
    let newProduct = {
        id: id,
        name: name,
        price: price,
        stock: stock
    };
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    renderProduct();
    resetForm();
}
addProduct();
function renderProduct() {
    let tbody = document.getElementById("tbody");
    let str = "";
    if (products.length === 0) {
        document.getElementById("emptyState").style.display = "block";
        tbody.innerHTML = "";
        return;
    } else {
        document.getElementById("emptyState").style.display = "none";
    }
    for (let i = 0; i < products.length; i++) {
        str += `
        <tr>
            <td>${i + 1}</td>
            <td class="td-id">${products[i].id}</td>
            <td class="td-name">${products[i].name}</td>
            <td class="td-price">${Number(products[i].price).toLocaleString()} ₫</td>
            <td class="center" style="font-weight:700">${products[i].stock}</td>
            <td>
                <button onclick="deleteProduct('${products[i].id}')">Xóa</button>
                <button onclick="editProduct('${products[i].id}')">sửa</button>
            </td>
        </tr>
        `;
    }
    tbody.innerHTML = str;
    document.getElementById("totalBadge").innerText = products.length + " sản phẩm";
}
function resetForm() {
    document.getElementById("iName").value = "";
    document.getElementById("iPrice").value = "";
    document.getElementById("iStock").value = "";
}
function deleteProduct(id) {
    if (confirm("Bạn có chắc muốn xóa không?")) {
        products = products.filter(item => item.id !== id);
        localStorage.setItem("products", JSON.stringify(products));
        renderProduct();
    }
}
function editProduct(id) {
  let p = products.find(p => p.id === id);
  document.getElementById("iName").value = p.name;
  document.getElementById("iPrice").value = p.price;
  document.getElementById("iStock").value = p.stock;
  editId = id;
  document.getElementById("btnSubmit").innerText = "Cập nhật";
}
function findProduct(){
    let keyword = document.getElementById("searchInput").value.tolowercase();
    let filter

    
}
editProduct();
findProduct();
deleteProduct();
