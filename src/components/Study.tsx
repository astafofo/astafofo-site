// Four decorative line studies: platter, file layers, fingerprint, signal.
export function Study({ index }: { index: number }) {
  const type = index % 4;
  return (
    <div className="study" aria-hidden="true">
      <svg viewBox="0 0 500 200" fill="none" strokeWidth="1.2">
        <defs>
          <linearGradient id={"ink" + index} x2="1" y2=".35">
            <stop stopColor="#757478" />
            <stop offset=".4" stopColor="white" />
            <stop offset=".74" stopColor="#757478" />
            <stop offset="1" stopColor="#E4E3E6" />
          </linearGradient>
        </defs>
        <g stroke={"url(#ink" + index + ")"} transform="translate(250 100)">
          {Array.from({ length: 26 }, (_, i) => {
            const d = i - 12.5;
            switch (type) {
              case 0:
                return (
                  <ellipse
                    key={i}
                    rx={30 + i * 4.1}
                    ry={14 + i * 2.3}
                    transform="rotate(-24)"
                  />
                );
              case 1:
                return (
                  <rect
                    key={i}
                    x="-68"
                    y="-45"
                    rx="6"
                    width="136"
                    height="90"
                    transform={
                      "translate(" + d * 6 + " " + d * -2 + ") skewY(18)"
                    }
                  />
                );
              case 2:
                return (
                  <ellipse
                    key={i}
                    rx="95"
                    ry="38"
                    transform={"rotate(" + i * 7 + ")"}
                  />
                );
              default:
                return (
                  <path
                    key={i}
                    d={
                      "M-180 " +
                      d * 2 +
                      " C-70 " +
                      d * 2 +
                      " -65 " +
                      (-155 + d * 3) +
                      " 0 " +
                      d * 4 +
                      " S80 " +
                      d +
                      " 180 " +
                      d * 2
                    }
                  />
                );
            }
          })}
        </g>
      </svg>
      <span className="micro">0{index + 1}</span>
    </div>
  );
}
