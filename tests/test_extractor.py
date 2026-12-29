import unittest
from scripts.extract_schedules import assemble_rows

def row(nrc, title, professor="DOCENTE PRUEBA"):
    return [nrc, "", "TEORIA", "TEST101", "550", title, "30", professor, "LU 09:00 A 10:30 SALA1", "PRESENCIAL"]

class ExtractorAssemblyTests(unittest.TestCase):
    def test_nrc_digit_continues_on_next_page(self):
        pages=[[[row("1234", "EJEMPLO")]], [[row("5", "", "")]]]
        rows, problems, reconstructed=assemble_rows(pages)
        self.assertEqual(rows[0]["cells"][0], "12345")
        self.assertEqual(rows[0]["pages"], [1,2])
        self.assertEqual(reconstructed, 1)
        self.assertEqual(problems, [])

    def test_wrapped_record_fields_are_retained(self):
        pages=[[[row("12345", "INFRAESTRUCTU")]], [[["", "", "", "", "", "RA TI", "", "", "", ""]]]]
        rows, _, reconstructed=assemble_rows(pages)
        self.assertEqual(rows[0]["cells"][5], "INFRAESTRUCTURA TI")
        self.assertEqual(reconstructed, 1)

if __name__ == "__main__":
    unittest.main()
