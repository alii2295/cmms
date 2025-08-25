import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface FaqItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export default function Faq() {
  const [expanded, setExpanded] = useState<string | false>(false);
  const { t }: { t: any } = useTranslation();

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const faqItems: FaqItem[] = [
    {
      id: 'panel2',
      title: 'Which types of users are considered free users?',
      content: (
        <>
          <Typography variant="body1" paragraph>
            There are three user types that do not require a paid license:
          </Typography>
          <Box component="ol" sx={{ pl: 2 }}>
            <li>
              <Typography variant="body1">
                <strong>View Only Users</strong> — Supervisors who log in infrequently to view maintenance activity, submit work requests, and run reports.
              </Typography>
            </li>
            <li>
              <Typography variant="body1">
                <strong>Requester Users</strong> — Can submit work requests and view their status but cannot access other CMMS data.
              </Typography>
            </li>
            <li>
              <Typography variant="body1">
                <strong>Third-Party Users</strong> — Vendors or contractors; cannot sign in but can submit updates to tagged work orders via public link.
              </Typography>
            </li>
          </Box>
        </>
      )
    },
    {
      id: 'panel3',
      title: 'Which types of users are considered paid users?',
      content: (
        <>
          <Typography variant="body1" paragraph>
            There are three user types that require a paid license:
          </Typography>
          <Box component="ol" sx={{ pl: 2 }}>
            <li>
              <Typography variant="body1">
                <strong>Admin Users</strong> — Manage the account, work requests, and work orders. Multiple admins allowed.
              </Typography>
            </li>
            <li>
              <Typography variant="body1">
                <strong>Technical Users</strong> — Technicians who manage their work orders, add updates, and create new work orders.
              </Typography>
            </li>
            <li>
              <Typography variant="body1">
                <strong>Limited Technical Users</strong> — Same as technical users but only see assigned work orders.
              </Typography>
            </li>
          </Box>
        </>
      )
    },
    {
      id: 'panel4',
      title: 'Can I change plans later?',
      content: <Typography>Yes, you can upgrade or downgrade your plan anytime.</Typography>
    },
    {
      id: 'panel5',
      title: 'Is there a free trial?',
      content: <Typography>Yes, we offer a 30-day free trial of the Professional plan.</Typography>
    },
    {
      id: 'panel6',
      title: 'Do you offer discounts for non-profits?',
      content: <Typography>Yes, contact our sales team for special pricing.</Typography>
    },
    {
      id: 'panel7',
      title: 'What payment methods do you accept?',
      content: <Typography>We accept major credit cards, bank transfers, and PayPal. Enterprise plans can use invoicing.</Typography>
    },
    {
      id: 'panel8',
      title: 'Can I cancel my subscription?',
      content: <Typography>Yes, cancel anytime and retain access until the end of the billing period.</Typography>
    },
    {
      id: 'panel9',
      title: 'Is my data secure?',
      content: <Typography>Yes, all data is encrypted in transit and at rest. Regular security audits performed.</Typography>
    }
  ];

  return (
    <Box sx={{ mt: 8, mb: 8 }}>
      <Typography variant="h2" component="h2" gutterBottom textAlign="center">
        {t('Frequently Asked Questions')}
      </Typography>

      <Box sx={{ mt: 2 }}>
        {faqItems.map((item) => (
          <Accordion
            key={item.id}
            expanded={expanded === item.id}
            onChange={handleChange(item.id)}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              aria-controls={`${item.id}-content`}
              id={`${item.id}-header`}
            >
              <Typography variant="h6" fontWeight="bold">
                {item.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>{item.content}</AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
}
