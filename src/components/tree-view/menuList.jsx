import React from "react";
import MenuItem from "./menuItem";

const MenuList = ({ list = [] }) => {
  return (
    <ul className="menu-list-container">
      {list && list.length
        ? list.map((listItem) => (
            <MenuItem item={listItem} key={listItem.label} />
          ))
        : null}
    </ul>
  );
};

export default MenuList;
