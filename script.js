let dataArray = [];

document.getElementById('dataForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const input = document.getElementById('dataInput');
    const value = input.value.trim();
    
    if (value) {
        dataArray.push(value);
        input.value = '';
        updateList();
    }
});

function updateList() {
    const list = document.getElementById('dataList');
    list.innerHTML = '';
    
    dataArray.forEach(function(item) {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
    });
}