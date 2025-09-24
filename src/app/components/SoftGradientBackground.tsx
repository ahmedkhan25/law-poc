export default function SoftGradientBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className="blob" style={{ top: '-10%', left: '-10%', background: 'radial-gradient(closest-side, rgba(124,58,237,.32), rgba(124,58,237,0))' }} />
      <span className="blob" style={{ bottom: '-20%', right: '-10%', background: 'radial-gradient(closest-side, rgba(236,72,153,.28), rgba(236,72,153,0))' }} />
      <span className="blob" style={{ top: '20%', right: '15%', background: 'radial-gradient(closest-side, rgba(59,130,246,.24), rgba(59,130,246,0))' }} />
      <span className="film" />
      <style jsx>{`
        .blob {
          position: absolute;
          width: 600px;
          height: 600px;
          filter: blur(50px);
          animation: float 22s ease-in-out infinite alternate;
          transform: translateZ(0);
        }
        .blob:nth-child(2) { width: 700px; height: 700px; animation-duration: 28s; }
        .blob:nth-child(3) { width: 500px; height: 500px; animation-duration: 26s; }
        .film {
          position: absolute;
          inset: -10%;
          background: conic-gradient(from 180deg at 50% 50%, rgba(124,58,237,.08), rgba(236,72,153,.08), rgba(59,130,246,.08), rgba(124,58,237,.08));
          filter: blur(60px);
          animation: spin 36s linear infinite;
        }
        @keyframes float {
          0% { transform: translate3d(0,0,0) scale(1); opacity: .9; }
          50% { transform: translate3d(20px,-25px,0) scale(1.06); opacity: .9; }
          100% { transform: translate3d(-10px,10px,0) scale(1); opacity: .9; }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}


