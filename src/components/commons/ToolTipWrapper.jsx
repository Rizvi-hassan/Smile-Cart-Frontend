import React from "react";

import { Tooltip } from "neetoui";

const ToolTipWrapper = ({ showTooltip, children, ...tooltipProps }) => {
  if (!showTooltip) return children;

  return (
    <Tooltip {...tooltipProps}>
      <div>{children}</div>
    </Tooltip>
  );
};

export default ToolTipWrapper;
