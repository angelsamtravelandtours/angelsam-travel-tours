import brandArtwork from "../assets/images/angelsam-logo-optimized.jpg";

function Brand({ inverse = false, artwork = false }) {
  if (artwork) {
    return (
      <img
        className="brand-logo"
        src={brandArtwork}
        alt=""
        width="1400"
        height="697"
        fetchPriority="high"
      />
    );
  }

  return (
    <span className={`brand-lockup ${inverse ? "brand-lockup-inverse" : ""}`}>
      <span className="brand-name">AngelSam</span>
      <span className="brand-descriptor">Travel & Tours</span>
    </span>
  );
}

export default Brand;
