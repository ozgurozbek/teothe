"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function AvarielContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Avariel"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/avariel.png"}
              alt={"A winged elf with a pair of broad feathered wings."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Avariel",
                text: [
                  "Avariel are winged elves distinguished by a pair of large, feathered wings. Their bodies otherwise resemble those of other elves, with pointed ears, a slender build, and the long life associated with elven peoples. The wings are part of their natural anatomy rather than an external magical adornment, and they shape the way avariel move, build, dress, and interact with their surroundings.",
                  "Avariel are rare in surviving accounts. Their population declined after repeated dangers from powerful flying predators, and the communities that endured often withdrew to remote places. Isolation has been a recurring feature of their history, but it does not establish a single attitude or tradition shared by every avariel.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Flight",
                level: 2,
                text: [
                  "Their wings are broad and covered in feathers, with plumage that can vary in colour and pattern. The musculature of the back and shoulders supports flight, while the wing structure requires regular care. Damaged feathers can interfere with controlled movement through the air, making grooming and the condition of the plumage important aspects of daily life.",
                  "Flight affects practical design. Clothing and armour must leave room for the wings to open and fold, and carried equipment must not obstruct their movement. Avariel homes are commonly associated with heights, cliffs, and elevated aeries, where clear approaches and landing places are available. Their settlements make use of the vertical space that flight allows and are often difficult to approach without wings.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Communities",
                level: 2,
                text: [
                  "Avariel communities have often been small and separated by difficult distances. Their history includes periods of population decline and the loss of settlements, which contributed to the preservation of knowledge within isolated groups. Navigation, knowledge of weather and wind, and the maintenance of safe flight routes have practical importance for communities connected by air travel.",
                  "The demands of flight influence their architecture and material life, but avariel remain an elven people with varied forms of social organisation. Their surviving communities may preserve distinct histories and customs. Beyond their wings, elven ancestry, and the historical dangers that contributed to their rarity, no single political system or set of beliefs applies universally.",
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
