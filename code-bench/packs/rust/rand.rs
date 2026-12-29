// Added after the learner's program when it mentions `rand`. Same names as the real `rand` crate.
#[allow(dead_code)]
mod rand {
    use std::cell::Cell;
    use std::ops::{Range, RangeInclusive};
    thread_local!(static STATE: Cell<u64> = const { Cell::new(0) });

    fn next() -> u64 {
        STATE.with(|s| {
            let mut x = s.get();
            if x == 0 {
                crate::kit::send(b'!', 0, &[]);
                x = u32::from_le_bytes(crate::kit::reply()) as u64 * 2654435769 + 1;
            }
            x ^= x << 13;
            x ^= x >> 7;
            x ^= x << 17;
            s.set(x);
            x.wrapping_mul(0x2545F4914F6CDD1D) >> 11
        })
    }
    pub trait Sample: PartialOrd + Copy {
        fn between(low: Self, high: Self, with_high: bool) -> Self;
    }
    macro_rules! whole { ($($t:ty)*) => { $(
        impl Sample for $t {
            fn between(low: $t, high: $t, with_high: bool) -> $t {
                (low as i128 + next() as i128 % (high as i128 - low as i128 + with_high as i128)) as $t
            }
        }
    )* } }
    whole!(i8 u8 i16 u16 i32 u32 i64 u64 isize usize);
    macro_rules! decimal { ($($t:ty)*) => { $(
        impl Sample for $t {
            fn between(low: $t, high: $t, _: bool) -> $t { low + unit() as $t * (high - low) }
        }
    )* } }
    decimal!(f32 f64);
    impl Sample for char {
        fn between(low: char, high: char, with_high: bool) -> char {
            char::from_u32(u32::between(low as u32, high as u32, with_high)).unwrap_or(low)
        }
    }
    fn unit() -> f64 { next() as f64 / (1u64 << 53) as f64 }

    pub trait Pick<T> { fn pick(self) -> T; }
    impl<T: Sample> Pick<T> for Range<T> {
        #[track_caller]
        fn pick(self) -> T {
            assert!(self.start < self.end, "cannot sample empty range");
            T::between(self.start, self.end, false)
        }
    }
    impl<T: Sample> Pick<T> for RangeInclusive<T> {
        #[track_caller]
        fn pick(self) -> T {
            assert!(self.start() <= self.end(), "cannot sample empty range");
            T::between(*self.start(), *self.end(), true)
        }
    }
    /// A random number from a range, like `rand::random_range(1..=6)`.
    #[track_caller]
    pub fn random_range<T>(range: impl Pick<T>) -> T { range.pick() }
    /// True with this chance, from 0.0 to 1.0.
    pub fn random_bool(chance: f64) -> bool { unit() < chance }
}
