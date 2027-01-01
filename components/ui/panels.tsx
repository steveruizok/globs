import { styled } from "stitches.config"
import { motion } from "framer-motion"

export const PanelContainer = styled(motion.div, {
  position: "relative",
  overflow: "hidden",
  userSelect: "none",
  backgroundColor: "$panel",
})

export const ResizeHandle = styled(motion.div, {
  position: "absolute",
  top: "0px",
  width: "5px",
  height: "100%",
  cursor: "col-resize",
  transition: "background-color 0.12s",
  outline: "none",
  zIndex: "200",
  backgroundColor: "transparent",

  "&:hover:not(:active)": {
    transitionDelay: ".25s",
    backgroundColor: "$hint",
  },

  "&:active": {
    backgroundColor: "$outline",
  },
})

export const PanelInnerContainer = styled("div", {
  width: "100%",
  height: "100%",
  minWidth: "200px",
  overflow: "hidden",
  maxHeight: "100%",
  font: "$ui",

  "& > section": {
    margin: "0",
    padding: "0",
    overflowX: "hidden",
    overflowY: "scroll",
    position: "relative",

    "&:nth-of-type(2)": {
      borderTop: "1px solid $border",
    },

    "& h2": {
      font: "$section",
      fontWeight: "600px",
      display: "flex",
      alignItems: "center",
      width: "100%",
      height: "28px",
      backgroundColor: "$section",
      borderBottom: "1px solid $border",
      padding: "0 16px",
      margin: "0",
      position: "sticky",
      top: "0",
      zIndex: "1",
    },

    "&:hover > ol": {
      opacity: "1",
    },

    "& > ol": {
      position: "relative",
      listStyleType: "none",
      padding: "0",
      margin: "0",
      opacity: "0.5",

      "& > li": {
        margin: "0",
        padding: "0",
        paddingLeft: "16px",
        paddingRight: "5px",
        width: "100%",
        height: "28px",
        display: "grid",
        gridTemplateColumns: "1fr 28px",
        alignItems: "center",
        gap: "0",

        '&[data-isdragging="true"]': {
          background: "$hovered",
        },

        "&:hover": {
          color: "$hovered",
          background: "$hovered",
        },

        "@media (hover: hover)": {
          '&:not(:hover):not(:focus-within) [data-hidey="true"]': {
            opacity: 0,
          },
        },

        "& > button[data-hidey]": {
          justifyContent: "center",
        },

        "& > button": {
          display: "flex",
          alignItems: "center",
          width: "100%",
          height: "100%",
          border: "none",
          background: "none",
          backgroundColor: "none",
          padding: "0 0px",
          fontWeight: "400",
          cursor: "pointer",
          outline: "none",
          font: "$ui",
          color: "$text",

          '&[data-selected="true"]': {
            color: "$selected",
          },

          "&:hover > svg": {
            opacity: "1",
          },
        },
      },
    },
  },
})
