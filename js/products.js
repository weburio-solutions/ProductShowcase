async function loadProducts(){
  try{
    const res = await fetch('data/products.json');
    const products = await res.json();
    const container = document.getElementById('product-grid');
    container.innerHTML = products.map(p => `
      <div class="card">
        <h3>${p.name} <small style="color:#999">${p.version || ''}</small></h3>
        <p>${p.shortDescription}</p>
        <a href="${p.demoUrl || '#'}" target="_blank">Open demo</a>
      </div>
    `).join('');
  }catch(err){
    document.getElementById('product-grid').innerHTML = '<p style="color:red">Failed to load products.</p>';
    console.error(err);
  }
}
loadProducts();
