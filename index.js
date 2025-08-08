function pyramideGenerator(height, char) {
    if (typeof char != "string" || char.length == 0) {
        char = "#";
    }
    for (let i = 1; i <= height; i++) {
        let spaces = " ".repeat(height - i);
        let chars = char.repeat(2 * i - 1);
        console.log(spaces + chars);
    }
}

pyramideGenerator(5, "#");