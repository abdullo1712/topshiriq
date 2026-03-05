import React from "react";

function Products() {
  return (
    <div className="productsPages">
      <div className="container">
        <section class="banner_section">
          <div class="banner1">
            <img src="imgs/banner-1.png.png" />
            <div>
              <h3>Everyday Fresh & Clean with Our Products</h3>
              <button>Shop Now</button>
            </div>
          </div>

          <div class="banner1">
            <img src="imgs/banner-2.png.png" />
            <div>
              <h3>Make your Breakfast Healthy and Easy</h3>
              <button>Shop Now</button>
            </div>
          </div>

          <div class="banner1">
            <img src="imgs/banner-3.png.png" />
            <div>
              <h3>The best Organic Products Online</h3>
              <button>Shop Now</button>
            </div>
          </div>
        </section>

        <section class="products">
          <h2>Popular Products</h2>

          <div class="cards">
            <div class="card">
              <img src="imgs/lemon.png" />
              <h4>Fresh organic lemon</h4>
              <p>$2.15</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/coconut.png" />
              <h4>Best coconut pack</h4>
              <p>$2.45</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/watermelon.png" />
              <h4>Organic watermelon</h4>
              <p>$4.85</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/apple.png" />
              <h4>Fresh apple</h4>
              <p>$3.25</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/snack.png" />
              <h4>Healthy snack</h4>
              <p>$2.65</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/muffin.png" />
              <h4>Chocolate muffin</h4>
              <p>$5.45</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/pistachio.png" />
              <h4>Pistachio butter</h4>
              <p>$5.35</p>
              <button>Add</button>
            </div>

            <div class="card">
              <img src="imgs/cream.png" />
              <h4>Face cream</h4>
              <p>$3.85</p>
              <button>Add</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Products;
