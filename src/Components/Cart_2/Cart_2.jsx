import scss from "./Cart_2.module.scss";
import COFFEE from "../../assets/IMAGE (2).svg";

function Cart_2() {
  const bloc = [
    {
      img: COFFEE,
      price: "147.000",
      price_ac: "155.000",
      h3: "Combo Revo Đậm Đà",
      span: "Hàm lượng caffein trong Revo Đậm Đà đủ mạnh để làm bạn tỉnh táo làm việc...",
    },
    {
      img: COFFEE,
      price: "147.000",
      price_ac: "155.000",
      h3: "Combo Revo Đậm Đà",
      span: "Hàm lượng caffein trong Revo Đậm Đà đủ mạnh để làm bạn tỉnh táo làm việc...",
    },
    {
      img: COFFEE,
      price: "147.000",
      price_ac: "155.000",
      h3: "Combo Revo Đậm Đà",
      span: "Hàm lượng caffein trong Revo Đậm Đà đủ mạnh để làm bạn tỉnh táo làm việc...",
    },
    {
      img: COFFEE,
      price: "147.000",
      price_ac: "155.000",
      h3: "Combo Revo Đậm Đà",
      span: "Hàm lượng caffein trong Revo Đậm Đà đủ mạnh để làm bạn tỉnh táo làm việc...",
    },
  ];
  return (
    <section className={scss.Cart_2}>
      <span>Your Personalized Coffee</span>
      <h1>COMBO PHIN PHÊ</h1>
      <div className={scss.container}>
        {bloc.map((item, index) => (
          <div className={scss.bloc} key={index}>
            <img src={item.img} alt="" />
            <div className={scss.title}>
              <p>
                {item.price}
                <span>{item.price_ac}</span>
              </p>
              <h3>{item.h3}</h3>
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

export default Cart_2;
