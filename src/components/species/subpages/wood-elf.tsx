"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function WoodElfContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Wood Elf"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/wood-elf.png"}
              alt={"An elf dressed for woodland travel, with natural colours and light equipment."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Wood Elf",
                text: [
                  "Wood elves are an elven people closely associated with forests and woodland environments. They share the pointed ears, graceful build, keen senses, and long lifespan of other elves, but are especially adapted to movement through natural terrain. Their appearance varies, and their colouring can include shades that blend with woodland surroundings.",
                  "Their traditions are strongly connected with forest life. Wood elf communities are often self-reliant and protective of their territories, and their knowledge of local plants, animals, paths, and seasonal changes is built through long residence in woodland environments.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Woodland Adaptation",
                level: 2,
                text: [
                  "Wood elves are generally lean and agile, with features resembling those of other elves. Their hair, skin, and eye colours vary, while clothing is commonly practical for travel through trees and brush. Their senses and movement are well suited to woodland terrain, and many are described as fleet-footed and capable of moving quietly through natural surroundings.",
                  "Their familiarity with forests includes knowledge of paths, plants, animals, and the changing conditions of the environment. This knowledge is cultural and practical as well as physical. Wood elves are often adept at moving through woodland without disturbing it, and their traditions reflect long experience of living in close contact with nature.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Communities and Traditions",
                level: 2,
                text: [
                  "Wood elf settlements are often placed within forests and arranged around the surrounding terrain. Some use trees, groves, or natural clearings, while others rely on established paths and concealed approaches. Their communities may depend on hunting, gathering, cultivation, craft, and trade according to local conditions.",
                  "Wood elves are often protective of their homes and attentive to the balance of the natural environment. Their societies have varied forms of leadership, belief, and contact with outsiders. Their shared connection to forests is a recurring cultural and environmental feature, while the specific customs of each community differ.",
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
