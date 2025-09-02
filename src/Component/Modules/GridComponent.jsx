import React from "react";
import CardComponent from "./CardComponent";
import DevLens from "../../assets/logo-devlens.svg";
import stylespy from "../../assets/logo-style-spy.svg";
import speedboost from "../../assets/logo-speed-boost.svg";
import jsonwizard from "../../assets/logo-json-wizard.svg";
import tabmaster from "../../assets/logo-tab-master-pro.svg";
import viewportbuddy from "../../assets/logo-viewport-buddy.svg";
import markupnotes from "../../assets/logo-markup-notes.svg";
import gridguides from "../../assets/logo-grid-guides.svg";
import palettepicker from "../../assets/logo-palette-picker.svg";
import linkchecker from "../../assets/logo-link-checker.svg";
import domsnapshot from "../../assets/logo-dom-Snapshot.svg";
import consoleplus from "../../assets/logo-console-plus.svg";

const datas = [
  {
    image: DevLens,
    title: "DevLens",
    text: "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    image: stylespy,
    title: "StyleSpy",
    text: "Instantly analyze and copy CSS from any webpage element.",
    isActive: false,
  },
  {
    image: speedboost,
    title: "SpeedBoost",
    text: "Optimizes browser resource usage to accelerate page loading.",
    isActive: true,
  },
  {
    image: jsonwizard,
    title: "JSONWizard",
    text: "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    image: tabmaster,
    title: "TabMaster Pro",
    text: "Organizes browser tabs into groups and sessions.",
    isActive: false,
  },
  {
    image: viewportbuddy,
    title: "ViewportBuddy",
    text: "Simulates various screen resolutions directly within the browser.",
    isActive: true,
  },
  {
    image: markupnotes,
    title: "Markup Notes",
    text: "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    image: gridguides,
    title: "GridGuides",
    text: "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    image: palettepicker,
    title: "Palette Picker",
    text: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    image: linkchecker,
    title: "LinkChecker",
    text: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    image: domsnapshot,
    title: "DOM Snapshot",
    text: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    image: consoleplus,
    title: "ConsolePlus",
    text: "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];

const GridComponent = ({ currentBtn }) => {
  let result;
  if (currentBtn == "Active") {
    result = datas.filter((item) => item.isActive == true);
  } else if (currentBtn == "Inactive") {
    result = datas.filter((item) => item.isActive == false);
  } else {
    result = datas;
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 gap-1">
      {result.map((data, index) => (
        <CardComponent
          image={data.image}
          title={data.title}
          text={data.text}
          isActive={data.isActive}
          key={index}
        />
      ))}
    </section>
  );
};

export default GridComponent;
