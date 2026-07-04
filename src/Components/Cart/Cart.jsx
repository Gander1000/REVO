import scss from "./Cart.module.scss";
import ic from "../../assets/ic.svg";

function Cart() {
  const bloc = [
    {
      image: ic,
      h1: "Nguồn gốc",
      span: "Những hạt cà phê Arabica, Robusta đạt chất lượng theo tiêu chuẩn quốc tế.",
    },
    {
      image: ic,
      h1: "Nguồn gốc",
      span: "Những hạt cà phê Arabica, Robusta đạt chất lượng theo tiêu chuẩn quốc tế.",
    },
    {
      image: ic,
      h1: "Nguồn gốc",
      span: "Những hạt cà phê Arabica, Robusta đạt chất lượng theo tiêu chuẩn quốc tế.",
    },
    {
      image: ic,
      h1: "Nguồn gốc",
      span: "Những hạt cà phê Arabica, Robusta đạt chất lượng theo tiêu chuẩn quốc tế.",
    },
  ];
  return (
    <section className={scss.Cart}>
      <span>Your Personalized Coffee</span>
      <h1>COFFEE BUILD YOUR BASE</h1>
      <div className={scss.container}>
        {bloc.map((item, index) => (
            <div className={scss.cart_title} key={index}>
                <img src={item.image} alt="" />
                <h1>{item.h1}</h1>
                <span>{item.span}</span>
            </div>
        ))}
      </div>
    </section>
  );
}

export default Cart;
