import { logoImage } from '../data/images.js';

export default function Logo({ size = 30 }) {
  return <img src={logoImage} alt="FALEGO" className="falego-logo-img" style={{ height: size }} />;
}
