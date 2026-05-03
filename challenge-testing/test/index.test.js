const CarritoCompra=require("../index")

const NewProduct={
    title:"titulo",
    price:300
}
const NewProduct2={
    title:"titulo2",
    price:600
}

describe("Clase CarritoCompra",() => {
    it("debe existir la clase",() => {
        expect(CarritoCompra).toBeDefined();
        expect(typeof CarritoCompra).toBe("function");
        expect(CarritoCompra).toBeInstanceOf(Function);
    });
    it ("la clase debe tener los metodos de : Constructor, agregarProducto,calcularTotal,aplicarDescuento",()=>{
        expect (typeof CarritoCompra.prototype.constructor).toBe("function");
        expect (typeof CarritoCompra.prototype.agregarProducto).toBe("function");
        expect (typeof CarritoCompra.prototype.calcularTotal).toBe("function");
        expect (typeof CarritoCompra.prototype.aplicarDescuento).toBe("function");
    });
})
describe("Metodo Constructor ", () =>{
    it("inicializa el carrito con un array vacio.",()=>{
        const carritoCompra=new CarritoCompra();
        expect(carritoCompra.carrito).toEqual([]);
    })
})

describe("Metodo agregarProducto ", () =>{
    it("Recibe un objeto representando un producto y lo agrega al carrito",()=>{
        const carritoCompra=new CarritoCompra();
        carritoCompra.agregarProducto(NewProduct);
        expect(carritoCompra.carrito[0].title).toEqual(NewProduct.title)
        expect(carritoCompra.carrito[0].price).toEqual(NewProduct.price)
    })
})
describe("Metodo CalcularTotal ", () =>{
    it("Calcula el total de la compra sumando todos los precios de todos los productos del carrito",()=>{
        const carritoCompra=new CarritoCompra();
        carritoCompra.agregarProducto(NewProduct);
        carritoCompra.agregarProducto(NewProduct2);
        expect(carritoCompra.calcularTotal()).toBe(NewProduct.price+NewProduct2.price)
    })
})

describe("Metodo Aplicar descuento ", () =>{
    it("Aplica un descuento al total de la compra segun el procentaje especificado",()=>{
        const carritoCompra=new CarritoCompra();
        carritoCompra.agregarProducto(NewProduct);
        carritoCompra.agregarProducto(NewProduct2);
        expect(carritoCompra.aplicarDescuento(0)).toBe(NewProduct.price+NewProduct2.price)
        expect(carritoCompra.aplicarDescuento(50)).toBe((NewProduct.price+NewProduct2.price)/2)
        expect(carritoCompra.aplicarDescuento(100)).toBe(0)
    })
})