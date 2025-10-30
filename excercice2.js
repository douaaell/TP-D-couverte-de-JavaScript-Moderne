function testScope() {
    if (true) {
        var a = "var visible partout";
        let b = "let visible ici seulement";
    }
    console.log(a); // "var visible partout"
    console.log(b); // ReferenceError: b is not defined
}
testScope();