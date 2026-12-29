// Added after the learner's program when it mentions `robot`. The page keeps the map; this only sends messages.
#[allow(dead_code)]
mod robot {
    use std::fmt::Display;
    use std::panic::Location;

    fn send(op: u8, n: i32, line: u32) {
        crate::kit::send(op, line, &n.to_le_bytes());
    }
    fn ask(op: u8, line: u32) -> i32 {
        send(op, 0, line);
        i32::from_le_bytes(crate::kit::reply())
    }
    /// Drive forward. Stops the program if there is a wall.
    #[track_caller]
    pub fn forward(squares: i32) { send(b'f', squares, Location::caller().line()) }
    /// Reverse without turning.
    #[track_caller]
    pub fn back(squares: i32) { send(b'b', squares, Location::caller().line()) }
    /// Turn left on the spot.
    #[track_caller]
    pub fn left() { send(b'l', 0, Location::caller().line()) }
    /// Turn right on the spot.
    #[track_caller]
    pub fn right() { send(b'r', 0, Location::caller().line()) }
    /// How many clear squares are ahead.
    #[track_caller]
    pub fn distance() -> i32 { ask(b'd', Location::caller().line()) }
    /// The colour of the floor here, or "none".
    #[track_caller]
    pub fn colour() -> &'static str {
        match ask(b'c', Location::caller().line()) { 1 => "red", 2 => "blue", 3 => "green", _ => "none" }
    }
    #[track_caller]
    pub fn color() -> &'static str { colour() }
    /// True when the robot is on the flag.
    #[track_caller]
    pub fn at_goal() -> bool { ask(b'g', Location::caller().line()) != 0 }
    /// True when there is a bolt here.
    #[track_caller]
    pub fn on_bolt() -> bool { ask(b'o', Location::caller().line()) != 0 }
    /// Pick up the bolt here.
    #[track_caller]
    pub fn pick_up() { send(b'p', 0, Location::caller().line()) }
    /// Show a speech bubble.
    #[track_caller]
    pub fn say(words: impl Display) {
        crate::kit::send(b's', Location::caller().line(), words.to_string().as_bytes());
    }
}
