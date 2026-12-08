"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function GiffContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Giff"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/giff.png"}
              alt={"A muscular hippopotamus-headed humanoid wearing practical equipment."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Giff",
                text: [
                  "Giff are powerful humanoids with the head and broad features of a hippopotamus. They have thick skin, heavy jaws, and strong limbs, and their large frames give them considerable physical strength. Their appearance is distinctive, while their size and build influence the weapons, armour, and equipment they commonly use.",
                  "Giff are strongly associated with military organisation and the use of firearms. Their communities have a long tradition of service in organised companies, and rank, discipline, and formal command are recurring parts of their culture. They are also found beyond military organisations, including among travellers and those who support the work of larger groups.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Physical Nature",
                level: 2,
                text: [
                  "Their bodies are broad and muscular, with thick hides and powerful shoulders and arms. Their hippopotamus-like heads have broad snouts and jaws, and their hands are suited to handling large weapons and heavy equipment. Their physical strength supports demanding work as well as martial activity.",
                  "Giff are particularly well known for their familiarity with firearms. Their martial traditions also include other weapons, armour, drills, and the coordination of trained units. Military equipment and formal dress can be important parts of their public appearance, and their culture has a strong association with organised service and the handling of weapons.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Organisation and Warfare",
                level: 2,
                text: [
                  "Giff companies are commonly structured through rank and command. Their units may maintain strict expectations about discipline, obedience to orders, and the responsibilities of officers and enlisted members. Military service is a prominent element of giff history, but the people also include craftspeople, labourers, traders, and specialists whose work supports organised expeditions and daily life.",
                  "The use of firearms is a notable part of giff culture, and their familiarity with gunpowder weapons has become a defining feature in many accounts. Their broader identity also includes physical strength, formal organisation, and a practical approach to equipment and logistics. The precise organisation of each community or company can differ.",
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
