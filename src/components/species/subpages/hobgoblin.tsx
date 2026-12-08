"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function HobgoblinContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Hobgoblin"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/hobgoblin.png"}
              alt={"A disciplined goblinoid humanoid with reddish skin and pointed ears."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Hobgoblin",
                text: [
                  "Hobgoblins are goblinoids with larger, stronger builds than goblins. They commonly have pointed ears, pronounced brows, and skin in red, orange, or brown tones. Their bodies are suited to bearing armour and weapons, and their physical appearance reflects a people closely associated with organised work and martial training.",
                  "Hobgoblins share fey ancestry with goblins and bugbears. Their histories have often been connected through alliances, military structures, and systems of hierarchy. Hobgoblins are distinct among goblinoids for the importance many communities place on discipline, rank, and coordinated action.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Physical Characteristics",
                level: 2,
                text: [
                  "Hobgoblin society is strongly associated with organisation and collective discipline. Military formations, structured training, and formal leadership are prominent in many communities. Rank and service can carry social importance, and their institutions often rely on the coordination of individuals within a larger unit.",
                  "Their culture also includes formal customs, obligations, and exchanges of assistance. The idea of working together toward a shared purpose extends beyond warfare into craft, education, ceremony, and communal responsibilities. Their traditions can recognise skill and service through rank, formal acknowledgement, and duties owed between members of a group.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Tradition",
                level: 2,
                text: [
                  "Hobgoblin settlements and institutions often reflect careful organisation. Training grounds, armouries, workshops, and communal spaces support the work of the wider population. Their communities can be structured around military command, but they also require artisans, teachers, builders, and other specialists whose work sustains the settlement.",
                  "Hobgoblins remain part of the broader goblinoid family, but their social customs and physical build distinguish them from goblins and bugbears. Their fey ancestry, formal social organisation, and longstanding martial traditions are recurring elements of their identity. Local political structures and relations with neighbouring peoples vary.",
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
