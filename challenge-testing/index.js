class CarritoCompra{
    constructor(){
        this.carrito=[];
    }
    agregarProducto(producto){
        this.carrito.push(producto);
    }
    calcularTotal(){
        return this.carrito.reduce((acumulador,producto)=>acumulador+producto.price,0);
    }
    aplicarDescuento(discount){
        const total= this.calcularTotal();
        return total - (total*discount)/100;
    }
}
module.exports=CarritoCompra;