using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PasswordStrengthChecker
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.Write("Enter password: ");
            string pass = Console.ReadLine();

            if (pass.Length == 8)
            {
                Console.WriteLine("Strong Password");
            }
            else
            {
                Console.WriteLine("Must be atleast 8 characters long");
            }

            Console.ReadKey();
        }
    }
}
