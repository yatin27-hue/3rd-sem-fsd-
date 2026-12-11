import  EventEmitter from 'node:events';

const emitter = new EventEmitter();

//Register Event
emitter.on("Order placed", (orderName,value) => {
    console.log(`Order placed for ${orderName} with value ${value}`);
});

emitter.on("Order shipped", (orderName,value) => {
    console.log(`Order shipped for ${orderName} with value ${value}`);
});

emitter.on("Order delivered", (orderName,value) => {
    console.log(`Order delivered for ${orderName} with value ${value}`);
});

//Emit Event
emitter.emit("Order placed", "Laptop", 1000);
emitter.emit("Order shipped", "Laptop", 1000);
emitter.emit("Order delivered", "Laptop", 1000);

emitter.listenerCount("Order placed")

