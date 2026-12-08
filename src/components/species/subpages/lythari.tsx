"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function LythariContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Lythari"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/lythari.png"}
              alt={"An elven shapeshifter accompanied by a wolf-like presence."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Lythari",
                text: [
                  "Lythari are a rare elven people with an innate ability to change into wolves. Their elven appearance and wolf shape are two forms of the same individual, and the transformation is a natural part of their heritage rather than a curse or infection. This distinguishes them from ordinary lycanthropes, whose condition is commonly acquired.",
                  "Lythari retain elven ancestry and are closely associated with woodland environments. Their rarity and secluded way of life are recurring elements of their descriptions, although the details of their history and social organisation are limited.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Transformation and Nature",
                level: 2,
                text: [
                  "A lythari can assume a wolf form without losing its identity. The transformation is an inherited ability and does not make the individual a separate animal or a creature controlled by an outside curse. Their two forms are natural expressions of one lineage.",
                  "The ability to move between elven and wolf shapes distinguishes lythari from other elves. Their physical appearance in either form may vary, but the combination of elven ancestry and natural wolf transformation is the defining feature of the people.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Communities",
                level: 2,
                text: [
                  "Lythari are described as rare and associated with secluded woodland communities. Their small numbers and connection to wilderness environments distinguish them from the larger and more familiar elven populations.",
                  "The available lore establishes their transformation, elven nature, and rarity more clearly than it establishes their customs or institutions. Their communities are not described through a single universal government or detailed cultural system, so those matters should not be mistaken for fixed lythari traditions.",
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
