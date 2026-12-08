"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function DuergarContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Duergar"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/duergar.png"}
              alt={"A grey-skinned dwarf with a sturdy build and close-cropped hair."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Duergar",
                text: [
                  "Duergar, also called gray dwarves, are a dwarven people whose history is associated with deep subterranean realms. They are typically broad and sturdy, with grey or ashen skin and pale hair. Their long history underground has shaped their communities, crafts, and approach to survival in darkness and confined environments.",
                  "The ancestors of the duergar were enslaved by mind flayers. Generations of captivity and resistance left a lasting mark on their people, including the development of unusual psionic abilities. The memory of enslavement and the struggle for independence remain central elements of duergar history, although individual communities interpret that inheritance in different ways.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Abilities",
                level: 2,
                text: [
                  "Duergar have the compact, powerful build common to dwarves. Their skin is often described as grey, their hair pale, and their eyes adapted to underground life. Their bodies endure harsh conditions, and their communities are accustomed to the darkness, stone, and restricted spaces of subterranean settlements.",
                  "Their inherited psionic and magical abilities can include invisibility and a temporary increase in size and strength. These powers are associated with their unusual heritage and supplement the physical resilience shared with other dwarves. Duergar culture also includes skilled mining, metalworking, stonecraft, and the production of tools, weapons, and armour.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Traditions",
                level: 2,
                text: [
                  "Duergar settlements are commonly organised around mines, workshops, forges, and fortified halls. Labour and craft have a prominent place in their societies, and many communities maintain strict hierarchies and strong systems of authority. The demands of underground life encourage careful use of resources and defensive construction.",
                  "Their shared history includes captivity, hard-won independence, and recurring conflict with subterranean threats. This past has shaped a reputation for severity and suspicion, but it does not make every duergar community identical. Their social structures, relations with other peoples, and the degree of authority held by individual leaders vary across their different communities.",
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
