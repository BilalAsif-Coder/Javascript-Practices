function MobileMekar(Campoany, Model, DisplaySize, Colours, Price) {
    this.Campoany = Campoany;
    this.Model = Model;
    this.DisplaySize = DisplaySize;
    this.Colours = Colours;
    this.Price = Price;

    // this.MobileHandler = function () {
    //     console.log("Campoany Name --->", this.Campoany);
    //     console.log("Model Name --->", this.Model);
    //     console.log("DisplaySize  --->", this.DisplaySize);
    //     console.log("Colours Names --->", this.Colours);
    //     console.log("Price  --->", this.Price);

    // }

}


MobileMekar.prototype.MobileHandler = function () {
    console.log("Campoany Name --->", this.Campoany);
    console.log("Model Name --->", this.Model);
    console.log("DisplaySize  --->", this.DisplaySize);
    console.log("Colours Names --->", this.Colours);
    console.log("Price  --->", this.Price);
}



let c1 = new MobileMekar("iphone", "16 Pro", "4.3inch", ["blue", "pink", "titanium", "Black", "purple"], 120000)
let c2 = new MobileMekar("iphone", "12 Pro", "4.5inch", ["blue", "pink", "titanium", "Black", "purple"], 140000)
let c3 = new MobileMekar("iphone", "14 Pro", "4.7inch", ["blue", "pink", "titanium", "Black", "purple"], 160000)
let c4 = new MobileMekar("iphone", "17 Pro", "4.8inch", ["blue", "pink", "titanium", "Black", "purple"], 150000)
let c5 = new MobileMekar("iphone", "11 Pro", "4.9inch", ["blue", "pink", "titanium", "Black", "purple"], 220000)
let c6 = new MobileMekar("iphone", "15 Pro", "5.5inch", ["blue", "pink", "titanium", "Black", "purple"], 20000)
let c7 = new MobileMekar("iphone", "13 Pro", "7.5inch", ["blue", "pink", "titanium", "Black", "purple"], 520000)
let c8 = new MobileMekar("iphone", "16 Pro Max", "3.5inch", ["blue", "pink", "titanium", "Black", "purple"], 170000)
let c9 = new MobileMekar("iphone", "13 Pro Max", "5.5inch", ["blue", "pink", "titanium", "Black", "purple"], 122000)
let c10 = new MobileMekar("iphone", "16 Pro Max", "6.5inch", ["blue", "pink", "titanium", "Black", "purple"], 123000)

console.log(MobileMekar)
console.log(c5)
c3.MobileHandler()
console.log("Model" in c1);


