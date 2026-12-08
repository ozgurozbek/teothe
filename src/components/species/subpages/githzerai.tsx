"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function GithzeraiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Githzerai"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/githzerai.png"}
              alt={"A lean githzerai with austere features and a composed expression."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Githzerai",
                text: [
                  "Githzerai share their ancestry with the githyanki. Their forebears were enslaved by mind flayers and took part in the rebellion that freed their people. After liberation, the githzerai developed traditions centred on mental discipline, self-mastery, and resistance to outside control. Their history is therefore bound to the same struggle remembered by the githyanki, although their response to it took a different direction.",
                  "Githzerai are usually lean and angular, with features similar to other gith. Their minds are naturally suited to psionic discipline, and rigorous training develops those abilities into tools for defence, concentration, and the shaping of their surroundings.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Discipline and Psionic Practice",
                level: 2,
                text: [
                  "Meditation and mental discipline are central to githzerai traditions. Their training teaches control of thought, resistance to mental influence, and the focused direction of psychic force. Such discipline extends beyond combat and is part of their wider approach to study, personal development, and communal life.",
                  "Many githzerai live in austere communities and monastic centres where study, shared work, and disciplined practice are part of daily routine. Their architecture and way of life often reflect an emphasis on restraint and mental concentration. Psionic abilities are developed through sustained training rather than treated as an isolated gift.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Communities and History",
                level: 2,
                text: [
                  "Githzerai communities commonly place importance on self-discipline, cooperation, and the cultivation of the mind. Monastic settlements and communal centres are prominent in their history, although their social organisation is not limited to one institution or form of leadership. Some groups are organised around powerful psionic individuals, while others rely on communal discipline.",
                  "The division between githzerai and githyanki is a major part of their shared history. Both peoples descend from those who escaped mind flayer enslavement, but they developed different philosophies and traditions after their liberation. Their inherited psionic abilities and the pursuit of independence remain central features of githzerai identity.",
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
