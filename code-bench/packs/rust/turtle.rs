// Added after the learner's program when it mentions `turtle`. Names follow the `turtle` crate.
#[allow(dead_code)]
mod turtle {
    use std::fmt::Display;
    use std::panic::Location;
    use std::sync::atomic::{AtomicU8, Ordering::Relaxed};
    static COUNT: AtomicU8 = AtomicU8::new(0);

    pub struct Turtle { id: u8 }

    impl Default for Turtle { fn default() -> Self { Self::new() } }

    impl Turtle {
        #[track_caller]
        pub fn new() -> Turtle {
            let t = Turtle { id: COUNT.fetch_add(1, Relaxed) + 1 };
            t.send(b'N', 0.0, 0.0, Location::caller().line());
            t
        }
        fn send(&self, op: u8, a: f64, b: f64, line: u32) {
            let mut m = [self.id; 17];
            m[1..9].copy_from_slice(&a.to_le_bytes());
            m[9..].copy_from_slice(&b.to_le_bytes());
            crate::kit::send(op, line, &m);
        }
        fn words(&self, op: u8, text: &str, line: u32) {
            let mut m = vec![self.id];
            m.extend_from_slice(text.as_bytes());
            crate::kit::send(op, line, &m);
        }
        #[track_caller]
        pub fn forward(&mut self, distance: f64) { self.send(b'F', distance, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn backward(&mut self, distance: f64) { self.send(b'F', -distance, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn left(&mut self, degrees: f64) { self.send(b'L', degrees, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn right(&mut self, degrees: f64) { self.send(b'L', -degrees, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn go_to(&mut self, place: [f64; 2]) { self.send(b'G', place[0], place[1], Location::caller().line()) }
        #[track_caller]
        pub fn set_heading(&mut self, degrees: f64) { self.send(b'H', degrees, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn circle(&mut self, radius: f64) { self.send(b'O', radius, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn dot(&mut self, size: f64) { self.send(b'D', size, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn pen_up(&mut self) { self.send(b'U', 1.0, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn pen_down(&mut self) { self.send(b'U', 0.0, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn hide(&mut self) { self.send(b'V', 0.0, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn show(&mut self) { self.send(b'V', 1.0, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn set_pen_size(&mut self, size: f64) { self.send(b'W', size, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn set_pen_color(&mut self, colour: &str) { self.words(b'C', colour, Location::caller().line()) }
        #[track_caller]
        pub fn set_fill_color(&mut self, colour: &str) { self.words(b'I', colour, Location::caller().line()) }
        #[track_caller]
        pub fn set_background_color(&mut self, colour: &str) { self.words(b'K', colour, Location::caller().line()) }
        #[track_caller]
        pub fn begin_fill(&mut self) { self.send(b'B', 1.0, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn end_fill(&mut self) { self.send(b'B', 0.0, 0.0, Location::caller().line()) }
        #[track_caller]
        pub fn write(&mut self, text: impl Display) { self.words(b'X', &text.to_string(), Location::caller().line()) }
    }
}
