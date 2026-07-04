import scss from "./Slaider.module.scss";
import Cofe from "../../assets/IMAGE (1).svg";

function Slaider() {
  const cart = [
    {
      image: Cofe,
      price: "99.000",
      name: "REVO Morning",
      span: "đắng, hậu ngọt, hương hoa ",
    },
    {
      image: Cofe,
      price: "99.000",
      name: "REVO Morning",
      span: "đắng, hậu ngọt, hương hoa ",
    },
    {
      image: Cofe,
      price: "99.000",
      name: "REVO Morning",
      span: "đắng, hậu ngọt, hương hoa ",
    },
    {
      image: Cofe,
      price: "99.000",
      name: "REVO Morning",
      span: "đắng, hậu ngọt, hương hoa ",
    },
    {
      image: Cofe,
      price: "99.000",
      name: "REVO Morning",
      span: "đắng, hậu ngọt, hương hoa ",
    },
    {
      image: Cofe,
      price: "99.000",
      name: "REVO Morning",
      span: "đắng, hậu ngọt, hương hoa ",
    },
  ];
  return (
    <section className={scss.Slaider}>
      <span>Choose Your Favorite</span>
      <h1>CHUẨN GU ĐÚNG VỊ</h1>
      <div className={scss.container}>
        {cart.map((item, index) => (
          <div key={index} className={scss.cart}>
            <img src={item.image} alt="" />
            <div className={scss.title}>
              <p>{item.price}</p>
              <h1>{item.name}</h1>
              <span>{item.span}</span>
              <div className={scss.contai_button}>
                <button>MUA NGAY</button>
                <button>CHI TIẾT</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Slaider;
