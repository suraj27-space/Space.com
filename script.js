async function fetchSpaceData() {
    const query = document.getElementById('query').value || "Black Hole";
    const titleEl = document.getElementById('title');
    const imgEl = document.getElementById('space-img');
    const descEl = document.getElementById('desc');

    titleEl.innerText = "Scanning...";
    
    try {
        const url = `https://images-api.nasa.gov/search?q=${query}&media_type=image`;
        const res = await fetch(url);
        const data = await res.json();
        const item = data.collection.items[0];
        
        titleEl.innerText = item.data[0].title;
        imgEl.src = item.links[0].href;
        descEl.innerText = item.data[0].description;
    } catch (err) {
        titleEl.innerText = "Transmission Error";
        descEl.innerText = "Could not locate that object in this sector.";
    }
}
