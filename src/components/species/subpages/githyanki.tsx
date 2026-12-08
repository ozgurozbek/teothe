"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function GithyankiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Githyanki"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/githyanki.png"}
              alt={"A lean, sharp-featured githyanki warrior with pale skin."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Githyanki",
                text: [
                  "Githyanki descend from humanoids who were enslaved and controlled by mind flayers. Their ancestors eventually rebelled, broke free, and established an independent people. The memory of enslavement and liberation is central to their shared history, and their culture has often been shaped by a determination to resist domination and maintain strength.",
                  "Githyanki are commonly lean, with angular features and skin in yellow, green, or muted shades. They possess an innate aptitude for psionic power, and their traditions combine mental discipline with martial training. They share ancestry with the githzerai, although the two peoples developed different philosophies and social structures after their liberation.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Psionics",
                level: 2,
                text: [
                  "Psionic abilities are an important part of githyanki heritage. Mental powers support communication, perception, defence, and combat, and are cultivated through training. Their martial traditions are closely connected with mental discipline, so physical and psychic skills are often developed together rather than treated as unrelated practices.",
                  "Githyanki are commonly trained in the use of weapons and organised combat. Their history of enslavement has reinforced the importance of military readiness, command, and the defence of their independence. Their martial reputation is prominent, but their society also depends on the knowledge and work of artisans, scholars, and other specialists.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Traditions",
                level: 2,
                text: [
                  "Githyanki communities are often hierarchical and strongly organised around military service. Authority, rank, and training have important roles in many of their settlements, while the needs of defence and long-distance movement shape their strongholds and resources. Their society includes more than warriors, however, and specialist work supports the wider community.",
                  "Their relationship with the githzerai is marked by the division that followed their shared liberation from mind flayer control. The two peoples remember the same ancestral struggle but developed opposing traditions and have often remained in conflict. Githyanki communities also differ among themselves in their loyalties and internal allegiances; no one leader or political structure defines every group.",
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
