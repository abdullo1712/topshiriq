import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="body">
      <header>
        <div className="hero">
          <div className="container">
            <div className="hero_txt">
              <h3>Super Delicious</h3>
              <h1>The best way to stuff your wallet.</h1>
              <p>Today’s Best Deal</p>
              <button>
                <img src="/imgs/.svg" alt="" />
                Order Now
              </button>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="products">
          <div className="container">
            <h1>Popular Products</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore lacus vel facilisis.
            </p>

            <div className="product_umumiy">
              <div className="fruit_banner">
                <div className="fruits">
                  <button>
                    <span>ALL</span> <span>→</span>
                  </button>
                  <button>
                    <span>Snack</span> <span>→</span>
                  </button>
                  <button>
                    <span>Vegetable</span> <span>→</span>
                  </button>
                  <button>
                    <span>Fruit</span> <span>→</span>
                  </button>
                  <button>
                    <span>Bakery</span> <span>→</span>
                  </button>
                </div>
                <div className="banner">
                  <h2>Juicy</h2>
                  <h1>Fruits</h1>
                  <span>100% Natural</span>
                  <button>Shop Now</button>
                </div>
              </div>
              <div className="cards">
                <div className="box">
                  <img src="/imgs/product.png" alt="" />
                  <span>Vegetables</span>
                  <div className="raiting">
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                  </div>
                  <p>Fresh organic villa farm lomon 500gm pack</p>
                  <div className="price">
                    <span className="now">$120.25</span>
                    <span className="old">$123.25</span>
                  </div>
                </div>
                <div className="box">
                  <img src="/imgs/17.jpg.png" alt="" />
                  <span>Vegetables</span>
                  <div className="raiting">
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                  </div>
                  <p>Delicious white baked fresh bread and toast</p>
                  <div className="price">
                    <span className="now">$120.25</span>
                    <span className="old">$123.25</span>
                  </div>
                </div>
                <div className="box">
                  <img src="/imgs/9.jpg.png" alt="" />
                  <span>Vegetables</span>
                  <div className="raiting">
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                  </div>
                  <p>Best snakes with hazel nut pack 200gm</p>
                  <div className="price">
                    <span className="now">$120.25</span>
                    <span className="old">$123.25</span>
                  </div>
                </div>
                <div className="box">
                  <img src="/imgs/2.jpg.png" alt="" />
                  <span>Vegetables</span>
                  <div className="raiting">
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                  </div>
                  <p>Fresh organic apple 1kg simla marming</p>
                  <div className="price">
                    <span className="now">$120.25</span>
                    <span className="old">$123.25</span>
                  </div>
                </div>
                <div className="box">
                  <img src="/imgs/3.jpg.png" alt="" />
                  <span>Vegetables</span>
                  <div className="raiting">
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                  </div>
                  <p>Organic fresh venila farm watermelon 5kg</p>
                  <div className="price">
                    <span className="now">$120.25</span>
                    <span className="old">$123.25</span>
                  </div>
                </div>
                <div className="box">
                  <img src="/imgs/10.jpg.png" alt="" />
                  <span>Vegetables</span>
                  <div className="raiting">
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                    <img src="/imgs/star.svg" alt="" />
                  </div>
                  <p>Sweet crunchy nut mix 250gm pack</p>
                  <div className="price">
                    <span className="now">$120.25</span>
                    <span className="old">$123.25</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="peoples">
          <div className="container">
            <h1>Great Words From People</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore lacus vel facilisis.
            </p>
            <div className="pcards">
              <div className="pbox">
                <img src="/imgs/peop1.svg" alt="" />
                <h3>Co Founder</h3>
                <h2>Stephen Smith</h2>
                <p>
                  “eiusmpsu dolor sit amet, conse cte tur ng elit, sed do
                  eiusmod tem lacus vel facilisis.”
                </p>
              </div>
              <div className="pbox">
                <img src="/imgs/peop1.svg" alt="" />
                <h3>Co Founder</h3>
                <h2>Stephen Smith</h2>
                <p>
                  “eiusmpsu dolor sit amet, conse cte tur ng elit, sed do
                  eiusmod tem lacus vel facilisis.”
                </p>
              </div>
              <div className="pbox">
                <img src="/imgs/peop1.svg" alt="" />
                <h3>Co Founder</h3>
                <h2>Stephen Smith</h2>
                <p>
                  “eiusmpsu dolor sit amet, conse cte tur ng elit, sed do
                  eiusmod tem lacus vel facilisis.”
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
