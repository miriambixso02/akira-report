import * as React from "react";
import { useCollapse } from "react-collapsed";

export default function Collapse({ isActive, children }) {
  const [isExpanded, setExpanded] = React.useState(isActive);
  const { getToggleProps, getCollapseProps } = useCollapse({
    isExpanded
  });

  React.useEffect(() => {
    setExpanded(isActive);
  }, [isActive, setExpanded]);

  return (
    <>
      <button
        {...getToggleProps({
          style: { display: "block" },
          onClick: () => setExpanded((x) => !x)
        })}
      >
        {isActive ? "Collapse" : "Expand"}
      </button>
      <div {...getCollapseProps()}>
        {/* <h2 style={{ margin: 0, padding: 10 }}>
          Start editing to see some magic happen!
        </h2> */}
        {children}
      </div>
    </>
  );
}