"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function LizardfolkContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Lizardfolk"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/lizardfolk.png"}
              alt={"A scaled reptilian humanoid with a long tail and powerful jaws."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Lizardfolk",
                text: [
                  "Lizardfolk are reptilian humanoids with scaled skin, tails, claws, and powerful jaws. Their colours and markings vary, and their bodies are adapted to warm environments and life near water. Marshes, swamps, wetlands, and rivers are common habitats, although lizardfolk can inhabit other environments where food and shelter are available.",
                  "Their physical form supports both land and aquatic movement. Many lizardfolk are capable swimmers and can remain underwater for extended periods. Their senses, scales, and strength make them well suited to hunting and survival in wetland environments, where water, vegetation, and natural cover are important parts of daily life.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Survival",
                level: 2,
                text: [
                  "Lizardfolk make practical use of the materials available in their surroundings. Their tools, weapons, and structures may be made from wood, bone, stone, reeds, shells, or other local resources. Settlements can include raised platforms, natural barriers, and buildings adapted to wet ground and changing water levels.",
                  "Their communities rely on hunting, fishing, gathering, and the careful use of local resources. The conditions of a habitat shape how a group obtains food, constructs shelter, and defends its territory. Their knowledge of plants and animals is often grounded in direct experience of the ecosystems in which they live.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Communities and Traditions",
                level: 2,
                text: [
                  "Lizardfolk commonly organise into tribes or settlements with established leadership and communal responsibilities. Their traditions are shaped by kinship, territory, and the practical requirements of survival. Some communities include spiritual authorities, while others rely on chiefs or experienced leaders to direct shared work and defence.",
                  "Their customs differ according to local history and environment. Lizardfolk societies can maintain relationships with neighbouring peoples through trade, conflict, or coexistence, and their material culture reflects the resources available to them. Their reptilian anatomy, aquatic abilities, and close adaptation to natural habitats are shared features of the people.",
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
