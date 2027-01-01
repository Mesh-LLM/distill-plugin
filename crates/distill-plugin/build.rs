//! Platform linker settings for the `mesh-distill` binary.

fn main() {
    println!("cargo:rerun-if-changed=build.rs");
    // Windows MSVC defaults to a 1 MiB main-thread stack (vs 8 MiB on Linux/macOS).
    // Debug builds of the clap CLI parser and async plugin runtime need Linux/macOS parity.
    let target_os = std::env::var("CARGO_CFG_TARGET_OS").unwrap_or_default();
    let target_env = std::env::var("CARGO_CFG_TARGET_ENV").unwrap_or_default();
    if target_os == "windows" && target_env == "msvc" {
        println!("cargo:rustc-link-arg-bin=mesh-distill=/STACK:8388608");
    }
}
