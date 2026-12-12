import { ChangeEvent, useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';
import { Letter } from '../theory-utils/letter';
import { Note, n } from '../theory-utils/note';
import { getScaleFromUrlParams } from '../utils/url';
import Piano from './Piano';
import { ScaleInfo } from './ScaleInfo';
import { Scale, ScaleName, isScaleName } from '../theory-utils/scale';
import { useSearchParams } from 'wouter';
import { motion } from 'motion/react';

const scaleGroups: { label: string; names: ScaleName[] }[] = [
  {
    label: 'Major and minor',
    names: ['Major', 'Natural Minor', 'Harmonic Minor', 'Melodic Minor'],
  },
  {
    label: 'Other modes',
    names: ['Dorian', 'Phrygian', 'Lydian', 'Mixolydian', 'Locrian'],
  },
  {
    label: 'Pentatonic and blues',
    names: ['Major Pentatonic', 'Minor Pentatonic', 'Major Blues', 'Minor Blues'],
  },
];

export default function ScalesCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const scaleParam = searchParams.get('scale');
  const activeScale = scaleParam
    ? getScaleFromUrlParams(scaleParam)
    : new Scale(n('C'), 'Major');

  const [useFlat, setUseFlat] = useState(activeScale.tonic.accidental === 'b');

  function handleUseFlatChange(e: ChangeEvent<HTMLInputElement>) {
    const checked = e.target.checked;
    setUseFlat(checked);
    if (activeScale.tonic.accidental !== '') {
      const letters: Letter[][] = [
        ['C', 'D'],
        ['D', 'E'],
        ['F', 'G'],
        ['G', 'A'],
        ['A', 'B'],
      ];
      const newLetter = letters.filter(
        (x) => x[checked ? 0 : 1] === activeScale.tonic.letter,
      )[0][checked ? 1 : 0];
      setSearchParams({
        scale:
          new Note(newLetter, checked ? 'b' : '#').format(false) +
          ' ' +
          activeScale.name,
      });
    }
  }

  return (
    <div className="col-12 col-xl-10 col-xxl-9">
      <h3>Scale info</h3>
      <Row className="g-4">
        <Col md={4}>
          <p>Select root note and scale name</p>
          <Piano
            highlightedNotes={[activeScale.tonic]}
            useFlats={useFlat}
            onNoteClick={(note) =>
              setSearchParams({
                scale: note.format(false) + ' ' + activeScale.name,
              })
            }
            playSounds={true}
          />
          <Form.Group controlId="scale-name" className="my-3">
            <Form.Label>Scale</Form.Label>
            <Form.Select
              value={activeScale.name}
              onChange={(event) => {
                const name = event.target.value;
                if (!isScaleName(name)) {
                  return;
                }
                setSearchParams({
                  scale: activeScale.tonic.format(false) + ' ' + name,
                });
              }}
            >
              {scaleGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.names.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </Form.Select>
          </Form.Group>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <h6 className="mb-0">{activeScale.format()}</h6>
            <Form.Check
              type="switch"
              label="Use flats (b)"
              className="mb-0"
              checked={useFlat}
              onChange={handleUseFlatChange}
            />
          </div>
        </Col>
        <Col md={8}>
          <motion.div
            key={activeScale.format()}
            initial={{ rotateY: 180 }}
            animate={{ rotateY: 0 }}
            transition={{
              duration: 0.3,
            }}
          >
            <ScaleInfo scale={activeScale} />
          </motion.div>
        </Col>
      </Row>
    </div>
  );
}
