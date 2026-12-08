"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function MinotaurContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Minotaur"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/minotaur.png"}
              alt={"A powerful humanoid with the head of a bull and prominent horns."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Minotaur",
                text: [
                  "Minotaurs are muscular humanoids with the head and horns of a bull. Their bodies are broad and powerful, with strong legs, heavy shoulders, and bovine features that vary between individuals. Their horns are a defining feature of their anatomy and are used in defence and physical confrontation.",
                  "Minotaur traditions often include labyrinthine imagery and a strong association with mazes, navigation, and the testing of endurance. Their origins differ between accounts, and their shared appearance does not require every community to follow one origin story or social structure.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Physical Nature",
                level: 2,
                text: [
                  "A minotaur's bovine head has a broad muzzle, prominent horns, and features resembling those of a bull. Coat colour, horn shape, hair, and other details vary. Their powerful build supports heavy physical activity, and their size affects the equipment and spaces they use.",
                  "Minotaurs are associated with a strong sense of direction and an ability to remember routes. Their cultural imagery often includes mazes, guardianship, and the navigation of complex spaces. These associations appear in different traditions, although the meaning and importance of labyrinths vary between minotaur communities.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Minotaur societies differ across the traditions in which they appear. Some communities are martial, others have maritime or civic customs, and some maintain established settlements within larger populations. Their organisations and relationships with other peoples reflect their local histories rather than one universal minotaur culture.",
                  "Their horns, strength, and association with labyrinths are recurring features of minotaur identity. Families and communities develop different traditions, forms of leadership, and ways of life, while the shared bovine appearance and powerful physique remain common elements.",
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
