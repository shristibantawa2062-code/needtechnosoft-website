import logoPng from '../assets/logo.png';

export const Logo = ({ size = 36 }) => (
  <img
    src={logoPng}
    alt="Need Technosoft Pvt Ltd"
    style={{ height: size, width: "auto", objectFit: "contain", display: "block" }}
  />
);
