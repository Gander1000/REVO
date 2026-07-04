import scss from "./Heder.module.scss";
import revo from "../../assets/revo_Logo.svg";
import Fon from "../../assets/Fon.svg";
import Corzin from "../../assets/IC_CART.svg";
import Btn from "../../assets/BTN_PLAY.svg";

function Heder() {
  return (
    <section className={scss.Heder}>
      <div className={scss.left}>
        <div className={scss.contai_logo}>
          <img src={revo} alt="" />
          <h1>
            YOUR <br />
            <span>PERSONALIZED</span> <br />
            COFFEE
          </h1>
        </div>
      </div>
      <div className={scss.top}>
        <img src={Fon} alt="" />
        <img className={scss.video} src={Btn} alt="" />
      </div>
      <div className={scss.right}>
        <img src={Corzin} alt="" />
        <div className={scss.contai_a}>
          <a href="">TRANG CHỦ</a>
          <a href="">COFFEE</a>
          <a href="">PHIN MẠ MÀU</a>
          <a href="">COMBO PHIN PHÊ</a>
          <a href="">GIFTSET</a>
          <a href="">LIÊN HỆ</a>
        </div>
      </div>
    </section>
  );
}

export default Heder;
