// The channel between the modules above and the page. See `Run.frame` in kit.js.
#[allow(dead_code)]
mod kit {
    unsafe extern "C" {
        fn write(fd: i32, data: *const u8, len: usize) -> isize;
        fn read(fd: i32, data: *mut u8, len: usize) -> isize;
    }
    pub fn send(op: u8, line: u32, data: &[u8]) {
        let n = data.len().min(1000);
        let mut m = [0u8; 1008];
        m[0] = 2;
        m[1] = op;
        m[2..4].copy_from_slice(&(n as u16).to_le_bytes());
        m[4..8].copy_from_slice(&line.to_le_bytes());
        m[8..8 + n].copy_from_slice(&data[..n]);
        let (mut at, end) = (0, 8 + n);
        while at < end {
            at += unsafe { write(1, m.as_ptr().add(at), end - at) }.max(0) as usize;
        }
    }
    pub fn reply() -> [u8; 4] {
        let mut b = [0u8; 4];
        let mut at = 0;
        while at < 4 {
            at += unsafe { read(0, b.as_mut_ptr().add(at), 4 - at) }.max(0) as usize;
        }
        b
    }
}
