async function getPosts() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = 'Загружаю...';
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        const posts = await response.json();
        
        resultDiv.innerHTML = '<strong>Заголовки постов:</strong><br><br>';
        
        posts.forEach((post, i) => {
            resultDiv.innerHTML += `${i+1}. ${post.title}<br>`;
            console.log(`${i+1}. ${post.title}`);
        });
        
    } catch (error) {
        resultDiv.innerHTML = 'Ошибка: ' + error.message;
    }
}