"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function AstralElfContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Astral Elf"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/astral-elf.png"}
              alt={"An elf with luminous, star-like features and an otherworldly appearance."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Astral Elf",
                text: [
                  "Astral elves are an elven people whose ancestry was shaped by generations spent far from ordinary worlds. Their ancestors travelled beyond familiar realms and adapted to an existence amid the great void between worlds. That long separation left a distinct mark on their lineage: astral elves retain the familiar form and heritage of elves, but their bodies and souls carry a faint radiance associated with their unusual history.",
                  "Their communities have a long history of movement between distant places. The experience of travelling across immense distances and living where the passage of time differs from that of many worlds has shaped how astral elves preserve memory and tradition. They are not a separate celestial kind of being; they remain elves whose ancestry has been altered by an extraordinary environment.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Lifespan",
                level: 2,
                text: [
                  "Astral elves share the pointed ears, graceful build, and other familiar features of elves. Their appearance may include pale, metallic, or unusually coloured hair, luminous eyes, and a star-like quality to the skin or features. These traits reflect the radiant influence that has become part of their inherited nature, although their appearance varies from individual to individual.",
                  "Their inherited magic is expressed through an affinity for light and extraordinary movement. The same heritage that gives them a distinctive appearance also shapes their relationship with rest and memory. Like other elves, they enter a meditative trance rather than sleeping in the ordinary way.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Astral elf communities are accustomed to long journeys, remote settlements, and contact with many different peoples. Their history can encompass periods far longer than the lives of shorter-lived neighbours, allowing traditions, records, and learned skills to pass through unusually long chains of personal memory. Travel and exchange have exposed different communities to a wide range of customs.",
                  "Their society is not defined by one universal government or occupation. Some communities are shaped by travel and exploration, while others maintain settled traditions and accumulated learning. Their shared identity comes from elven ancestry, radiant heritage, long memory, and the experience of having developed beyond the ordinary boundaries of a single world.",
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
