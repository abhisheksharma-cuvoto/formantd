import Image from "next/image";
import { Card } from "antd";

function PaginationCard({ catData }) {
  return (
    <Card
      hoverable
      style={{ width: 200, height: 200, position: "relative" }}
      cover={
        <Image
          src={catData.url}
          alt={catData.id}
          fill
          objectFit="cover"
        ></Image>
      }
    ></Card>
  );
}

export default PaginationCard;
