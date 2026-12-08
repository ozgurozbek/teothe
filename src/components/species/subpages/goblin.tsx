"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function GoblinContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Goblin"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/goblin.png"}
              alt={"A small goblinoid humanoid with pointed ears and sharp features."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Goblin",
                text: [
                  "Goblins are small humanoids with pointed ears, prominent eyes, and compact bodies. Their skin can occur in shades of green, yellow, orange, or other earthy colours, and their features vary between communities. They are smaller than hobgoblins and bugbears, with a build that allows them to move through spaces too restricted for larger creatures.",
                  "Goblins are one of the three best-known goblinoid peoples, alongside hobgoblins and bugbears. The three share ancestry and a connected history, but their physical characteristics and social traditions differ. Goblins have often lived alongside or under the authority of larger goblinoid groups, though independent communities also exist.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and History",
                level: 2,
                text: [
                  "Their small size and agility are significant physical characteristics. Goblins can move through cramped spaces, use cover effectively, and make homes in environments where larger creatures may struggle to travel. Their settlements range from rough camps and caves to more established communities, depending on available resources and the relationships they maintain with neighbouring peoples.",
                  "Goblinoids share a fey ancestry, which is part of goblin heritage. Their histories have often intersected with those of hobgoblins and bugbears, and political relationships between the three peoples can include alliance, hierarchy, subordination, and rivalry. Goblin communities have adapted to a wide range of circumstances.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Culture",
                level: 2,
                text: [
                  "Goblin societies can be organised around families, tribes, small bands, or larger settlements. Some are incorporated into broader goblinoid military structures, while others maintain their own leadership and livelihoods. Their social arrangements are shaped by local history and by the resources and protection available to the community.",
                  "Goblins are known for making use of scavenged materials, improvised tools, and available resources. Their practical craft can include traps, equipment, and repairs, particularly where a settlement has limited access to manufactured goods. Their shared ancestry and small stature distinguish them, but their occupations and customs vary widely between communities.",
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
