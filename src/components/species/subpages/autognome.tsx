"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function AutognomeContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Autognome"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/autognome.png"}
              alt={"A small constructed gnome-like automaton with articulated limbs."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Autognome",
                text: [
                  "Autognomes are small constructed beings made in the likeness of gnomes. They are built from mechanical components and animated by magic, but they are not mindless machines. An autognome can think, learn, remember, form attachments, and make independent decisions. Their capacity for individual thought means that their existence can continue far beyond the task or purpose for which they were first made.",
                  "Many autognomes originate from the work of gnome inventors, who create them as assistants, companions, or specialised helpers. A creator's intentions may shape an autognome's first design, but do not determine its entire life. Some become separated from their makers, while others remain connected to the people and workshops from which they came.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Construction and Physiology",
                level: 2,
                text: [
                  "An autognome's body is constructed rather than biological. Its frame may contain articulated joints, protective casing, internal mechanisms, and components that perform functions normally served by organs. Their outer materials and details vary according to the maker's craft: metal, wood, ceramic, stone, and other worked substances can form parts of the body.",
                  "Their constructed nature changes the way they rest and recover. Autognomes can enter a state of alert rest rather than sleeping as most humanoids do, and their bodies can be repaired through mechanical work and suitable magic. A damaged part may require adjustment or replacement, and different designs can require different forms of maintenance. Their mechanical bodies can also incorporate specialised features intended for particular kinds of work.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Origins and Individuality",
                level: 2,
                text: [
                  "Autognomes are associated with gnomish inventiveness and the construction of mechanical companions. Their forms often reflect the skill, materials, and priorities of their makers, so two autognomes need not look alike. Some are elaborate clockwork constructions, while others are simpler in appearance or built around a particular task.",
                  "An autognome's original design is only one part of its history. Experience can change its knowledge, preferences, relationships, and sense of identity. Their constructed bodies do not make them possessions once they possess independent thought; they are sentient beings with individual histories, and their origins as crafted creations remain distinct from the choices they make thereafter.",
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
