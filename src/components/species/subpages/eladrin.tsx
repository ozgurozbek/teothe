"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function EladrinContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Eladrin"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/eladrin.png"}
              alt={"An elf whose appearance reflects a changing season."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Eladrin",
                text: [
                  "Eladrin are elves whose nature is strongly influenced by fey magic and the changing seasons. Their appearance can shift among four seasonal expressions: spring, summer, autumn, and winter. These changes are more than clothing or decoration; the season is reflected in their physical appearance and in the magic associated with them.",
                  "Eladrin retain the long life, pointed ears, and graceful build associated with elves. Their seasonal nature distinguishes them from other elven peoples, and the season expressed by an individual can change over time. They are closely associated with enchanted natural places and with elven traditions shaped by fey influence.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Seasonal Forms",
                level: 2,
                text: [
                  "The four seasonal expressions have distinct appearances and magical qualities. Spring is associated with renewal and growth, summer with heat and intensity, autumn with change and harvest, and winter with cold and stillness. These associations inform the visual and magical character of each seasonal form; they do not represent separate lineages or fixed castes.",
                  "An eladrin's colouring and outward appearance may change with the season that currently resonates with them. Skin, hair, eyes, and surrounding magical effects can reflect the seasonal expression. Their shifting appearance is one of the clearest signs of their fey nature and differentiates them from elves whose physical form remains more consistent.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Culture",
                level: 2,
                text: [
                  "Eladrin communities are associated with enchanted forests, fey courts, and places where natural cycles carry supernatural significance. Seasonal observances, art, ceremony, and gatherings may reflect the changing year. Their traditions vary between communities, but the seasonal cycle remains an important part of eladrin cultural identity.",
                  "Eladrin are closely related to other elves, yet their fey heritage shapes their customs and the way they experience change. Communities can preserve formal traditions and courtly structures, while others maintain smaller settlements. Their shared identity is expressed through seasonal forms, fey magic, and an enduring connection to enchanted natural environments.",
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
