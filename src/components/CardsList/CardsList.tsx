import React from "react";

export interface CardsListProps<T> {
  data: T[];
  className?: string;
  render: (item: T) => React.ReactNode;
}

const CardsList = <T,>({ data, className, render }: CardsListProps<T>) => {
  return (
    <div
      className={`grid ${className ?? ""} max-h-[300px] gap-3 overflow-auto`}
    >
      {data.map(render)}
    </div>
  );
};

export default CardsList;
