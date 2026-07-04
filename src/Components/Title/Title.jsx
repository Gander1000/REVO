import scss from "./Title.module.scss";
import pr from "../../assets/pr-0018-r.svg";
import IC from "../../assets/IC_coffee.svg";
import { useState } from "react";

function Title() {
  const [active, setActive] = useState(1);
  return (
    <section className={scss.Title}>
      <span>Best Gift For Best Friend</span>
      <h1>GIFTSET</h1>
      <div className={scss.contai_title}>
        <img className={scss.pr} src={pr} alt="" />
        <div className={scss.text}>
          <p>285.000</p>
          <h2>Giftset "Cà phê phin Việt Nam"</h2>
          <span>
            Món quà tuyệt vời dành cho người sành cà phê. Hạt cà phê được Revo
            cẩn trọng chọn lựa, rang xay theo công nghệ và bí quyết học hỏi từ
            những nghệ nhân nổi tiếng, cùng với tình yêu, sự đam mê của người
            làm cà phê… tạo ra những tách cà phê tinh khiết chỉ dành riêng cho
            bạn.
          </span>
          <div className={scss.contai}>
            <div className={scss.bloc}>
              <img src={IC} alt="" />
              <h3>
                Loại hạt<p>Fine Robusta Blend</p>
              </h3>
            </div>
            <div className={scss.bloc}>
              <img src={IC} alt="" />
              <h3>
                Loại hạt<p>Fine Robusta Blend</p>
              </h3>
            </div>
          </div>
          <div className={scss.button}>
            <button>MUA NGAY</button>
            <button>CHI TIẾT</button>
          </div>
        </div>
        <div className={scss.number}>
          <p
            className={active === 1 ? scss.active : ""}
            onClick={() => setActive(1)}
          >
            1
          </p>
          <p
            className={active === 2 ? scss.active : ""}
            onClick={() => setActive(2)}
          >
            2
          </p>
          <p
            className={active === 3 ? scss.active : ""}
            onClick={() => setActive(3)}
          >
            3
          </p>
        </div>
      </div>
    </section>
  );
}

export default Title;
