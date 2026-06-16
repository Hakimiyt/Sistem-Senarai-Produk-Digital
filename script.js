const messageOutput = document.getElementById('messageOutput');

document.getElementById('getDataBtn').addEventListener('click', function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ralat sambungan: ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            console.log('Produk Data: ', data);
            const produkData = data.map(item => `<h3><b>Title:</b> ${item.title}</h3><p><b>Body:</b> ${item.body}</p>`).join('');
            document.getElementById('produkData').innerHTML = produkData;
            messageOutput.textContent = 'Data berjaya diperoleh!';
        })
        .catch(error => {
            console.error('Ralat:', error);
            messageOutput.textContent = 'Gagal mendapatkan data: ' + error.message;
        });
});