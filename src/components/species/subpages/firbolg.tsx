"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function FirbolgContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Firbolg"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/firbolg.png"}
              alt={"A tall, broad humanoid with gentle giant-like features."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Firbolg",
                text: [
                  "Firbolgs are large humanoids with giant ancestry and a strong connection to the natural world. They are usually taller and broader than humans, with broad features, large ears, and a distinctive nose. Their appearance can include subtle traces of fey influence, reflecting the unusual blend of giant and fey elements in their heritage.",
                  "Firbolgs are closely associated with forests and remote natural places. Their communities are often small and difficult to find, and their traditions place importance on living alongside the natural environment. Their relationship with the land is expressed through both practical knowledge and innate magic.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Innate Magic",
                level: 2,
                text: [
                  "Firbolg bodies are powerful and tall, with broad frames that reflect their giant ancestry. Their appearance varies, but descriptions often emphasise broad noses, prominent ears, and a somewhat bovine quality to their facial features. Their physical strength is accompanied by magical abilities that distinguish them from other giant-kin.",
                  "Their innate magic includes concealment, alteration of their appearance, and communication with animals and plants. These abilities support their connection to natural places and form part of their inherited nature. Their magic is not limited to formal spellcasting, and their association with living things is a recurring feature of firbolg lore.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Communities and Traditions",
                level: 2,
                text: [
                  "Firbolg communities are traditionally small and often maintain secluded woodland homes. They are associated with stewardship of the land and with avoiding unnecessary damage to the environments on which they depend. Their settlements may be difficult for outsiders to locate, and their knowledge of plants, animals, and local terrain is often extensive.",
                  "Firbolgs have a history of living apart from larger centres of population, but their communities are not all organised in the same way. Their shared giant ancestry, fey influence, natural magic, and close connection with woodland environments distinguish them from other peoples. Local traditions, leadership, and relationships with outsiders differ between groups.",
                ],
              }}
            />
          </Col>
        </Row>
        <Button href="/species">
          <span>
            See All Species <DoubleRightOutlined />
          </span>
        </Button>
      </Card>
    </section>
  );
}
