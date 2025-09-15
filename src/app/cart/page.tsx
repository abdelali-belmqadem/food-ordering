import CartItems from "./_components/CartItems";
import CheckoutForm from "./_components/CheckOutForm";

function CartPage() {
  return (
    <main>
      <section className="container mx-auto px-16 ">
        <div className="container mx-auto ">
          <h2 className="text-primary font-bold text-4xl italic text-center">
            {" "}
            Cart{" "}
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <CartItems  />
          <CheckoutForm />
        </div>
      </section>
    </main>
  );
}

export default CartPage;
