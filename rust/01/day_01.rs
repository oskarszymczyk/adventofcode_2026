use std::fs;

fn main() {
    let contents = fs::read_to_string("../../common/01/input.txt")
        .expect("Should have been able to read the file");

    for item in contents.split("\n") {
        println!("Item:\n{item}");
    }
}
