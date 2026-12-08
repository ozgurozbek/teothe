"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function DargonestiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Dargonesti"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/dargonesti.png"}
              alt={"A deep-water sea elf with dark blue skin and webbed hands."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Dargonesti",
                text: [
                  "Dargonesti are aquatic elves adapted to life in deep water. They retain the elven form, but their bodies have features suited to swimming and surviving below the surface, including webbed extremities and gills. Their eyes are adapted to the dim conditions of deep water, and their colouring and physical features distinguish them from surface-dwelling elves.",
                  "A distinctive part of their nature is the ability to assume the shape of a dolphin. This transformation allows them to move through the water in a form suited to fast swimming and travel. Their elven and dolphin forms are aspects of the same being, rather than separate creatures or an acquired curse.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Adaptation",
                level: 2,
                text: [
                  "Their bodies are adapted to an aquatic environment. Webbed hands and feet aid movement through water, while gills allow them to breathe beneath the surface. Their large eyes and other sensory features are suited to the reduced light of deep waters. Their ability to assume a dolphin form adds a second means of movement through the sea.",
                  "Dargonesti communities are associated with deep-water settlements and the seafloor. Their homes and material culture make use of resources available underwater, and their daily movement is shaped by currents, depth, and the geography of the sea. Their anatomy distinguishes them from land-dwelling elves and from aquatic peoples whose bodies are not elven in form.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Dargonesti history and society are closely connected to the sea. Communities depend on knowledge of underwater routes, currents, and the locations of food and shelter. Their distance from the surface can affect contact with land-dwellers, while their ability to move in dolphin form provides another means of crossing open water.",
                  "They share elven ancestry with other aquatic and land-dwelling elves, but their deep-water adaptation has given them a distinct culture and physical identity. Their communities maintain their own traditions and forms of leadership; beyond their aquatic nature and characteristic transformation, local customs differ and should not be treated as a single universal society.",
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
